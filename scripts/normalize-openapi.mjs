import assert from 'node:assert/strict';

const nodeKinds = [
  ['image', 'Image'],
  ['mention', 'Mention'],
  ['heading', 'Heading'],
  ['orderedList', 'OrderedList'],
  ['taskItem', 'TaskItem'],
  ['codeBlock', 'CodeBlock'],
];

export function normalizeOpenapiForScalar(source) {
  const schema = structuredClone(source);
  const schemas = schema.components?.schemas;
  const node = schemas?.TipTapNode;
  assert.equal(node?.anyOf?.length, 2, 'Review changed TipTapNode union before generating');
  const [structured, content] = node.anyOf;
  assert.deepEqual(Object.keys(structured), ['oneOf'], 'Cannot flatten a union with additional constraints');
  assert.equal(structured.oneOf?.length, nodeKinds.length, 'Review changed node variants before generating');
  assert.deepEqual(content, { $ref: '#/components/schemas/TipTapContentNode' });

  // The API publishes each structured variant as a named component; only the nested union is flattened.
  structured.oneOf.forEach((reference, index) => {
    const [type, suffix] = nodeKinds[index];
    assert.deepEqual(reference, { $ref: `#/components/schemas/TipTap${suffix}Node` });
    const variant = schemas[`TipTap${suffix}Node`];
    assert.equal(variant?.type, 'object');
    assert.ok(variant.required?.includes('type'), 'Discriminators must be required for disjoint variants');
    assert.equal(variant.properties?.type?.const, type, 'Discriminators must remain distinct');
  });
  node.anyOf = [...structured.oneOf, content];

  // Scalar synthesizes required fields only, but Bot creation needs a name OR a
  // template. Prefer a named request in samples without making name required.
  const botCreate = schema.paths['/v1/bots'].post.requestBody.content['application/json'].schema;
  assert.equal(botCreate.properties.name.type, 'string');
  assert.ok(!botCreate.required?.includes('name'));
  assert.ok(!botCreate.required?.includes('projectId'));
  assert.ok(botCreate.properties.templateId.enum.includes('polish-engineer'));
  botCreate['x-scalar-example'] = { projectId: 'project-id', name: 'My Bot' };
  // The body is optional in OpenAPI, so sample generation may omit it entirely.
  schema.paths['/v1/bots'].post['x-scalar-examples'] = [
    { lang: 'typescript', source: "const bot = await client.bots.create({ name: 'My Bot' });" },
    {
      lang: 'rust',
      source:
        'let response = client.bots().create().body(tembo_rs::models::BotsCreateBody::new().with_name("My Bot")).send().await?;',
    },
  ];
  return schema;
}

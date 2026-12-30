import Tembo from '@tembo-io/sdk';
import type { TipTapNode, TipTapContentNode } from '@tembo-io/sdk/resources/messages';
import type { GithubScanningAlertAssignedFilters } from '@tembo-io/sdk/resources/automations/templates';

type AssertFalse<Value extends false> = Value;
type IsAny<Value> = 0 extends (1 & Value) ? true : false;
type IsUnknown<Value> = unknown extends Value ? true : false;
type NodeIsNotAny = AssertFalse<IsAny<TipTapNode>>;
type NodeIsNotUnknown = AssertFalse<IsUnknown<TipTapNode>>;
type ChildIsNotUnknown = AssertFalse<IsUnknown<NonNullable<TipTapContentNode['content']>[number]>>;
type RejectsPrimitive = AssertFalse<number extends TipTapNode ? true : false>;
type RejectsInvalidChild = AssertFalse<{ type: 'paragraph'; content: number[] } extends TipTapNode ? true : false>;

const nestedDocument: TipTapNode = {
  type: 'doc',
  content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Typed children' }] }],
};

const client = new Tembo({ apiKey: 'typecheck-only' });
void client.live.authorize();
void client.live.subscribe({ resource: 'sessions.events', input: { scope: { sessionId: 'typecheck-only' } } });
void client.sessions.events.live.subscribe({ sessionId: 'typecheck-only' });
void client.models.list({ limit: 1 });
void client.automations.create({ instructions: { type: 'doc', content: [{ type: 'paragraph' }] } });
void client.messages.create({ sessionId: 'typecheck-only', content: 'Hello', richContent: { type: 'doc' } });
void client.automations.create({ instructions: nestedDocument });
void client.bots.create({ name: 'Projectless Bot' });
void client.bots.create({ templateId: 'polish-engineer', projectId: null });
void client.bots.update('typecheck-only', { projectId: null });
void client.bots.create({ name: 'Bounded history', compactAtTokens: 100_000 });
void client.bots.update('typecheck-only', { compactAtTokens: null });
void client.skills.create({
  name: 'Review', description: 'Review code', files: [{ filename: 'SKILL.md', content: 'Review code.' }],
  share: [{ type: 'user', id: 'member-one' }, { type: 'team', id: 'team-one' }, { type: 'organization' }],
});
// @ts-expect-error Compaction limits are numbers or null.
void client.bots.update('typecheck-only', { compactAtTokens: '100000' });
// @ts-expect-error A user audience requires its member ID.
void client.skills.create({ name: 'Review', description: 'Review', files: [], share: [{ type: 'user' }] });

const scanningFilters: GithubScanningAlertAssignedFilters = {
  repositories: ['tembo/monorepo'],
  assignees: ['maintainer'],
};
const scanningAssignees: string[] | undefined = scanningFilters.assignees;
// @ts-expect-error Assignees are GitHub login strings.
const invalidScanningFilters: GithubScanningAlertAssignedFilters = { assignees: [123] };

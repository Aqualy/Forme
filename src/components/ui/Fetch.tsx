import { useOnline } from '@/data/queries/public';
import { T, OfflineNotice, ErrorState, LoadingSkeleton } from '.';
import { RequestError } from '@/data/repositories/network';
export function Fetch({
  state,
}: {
  state: {
    dataUpdatedAt: number;
    isFetching: boolean;
    error: unknown;
    refetch: () => unknown;
    data: unknown;
  };
}) {
  const online = useOnline();
  if (!online) return <OfflineNotice time={state.dataUpdatedAt} />;
  if (state.error)
    return (
      <ErrorState
        message={
          state.error instanceof RequestError
            ? state.error.message
            : 'Could not refresh this section.'
        }
        retry={() => state.refetch()}
      />
    );
  if (!state.data && state.isFetching) return <LoadingSkeleton />;
  if (!state.dataUpdatedAt) return null;
  return (
    <T kind="meta" tone="secondary">
      {state.isFetching
        ? 'Refreshing…'
        : 'Updated ' + new Date(state.dataUpdatedAt).toLocaleString()}
    </T>
  );
}

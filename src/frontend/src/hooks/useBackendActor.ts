import { ExternalBlob, createActor } from "@/backend";
import type { BackendActor } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";

const stubUploadFile = async (_file: ExternalBlob): Promise<Uint8Array> => {
  return new Uint8Array();
};

const stubDownloadFile = async (_bytes: Uint8Array): Promise<ExternalBlob> => {
  return ExternalBlob.fromURL("");
};

/**
 * Provides the typed backend actor via core-infrastructure's useActor hook.
 * Returns { actor: BackendActor | null, isFetching: boolean }
 */
export function useBackendActor(): {
  actor: BackendActor | null;
  isFetching: boolean;
} {
  const result = useActor((canisterId, _upload, _download, options) =>
    createActor(canisterId, stubUploadFile, stubDownloadFile, options),
  );
  return result as { actor: BackendActor | null; isFetching: boolean };
}

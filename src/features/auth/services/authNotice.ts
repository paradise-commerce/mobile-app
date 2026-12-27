export type AuthNotice = {
  title: string;
  message: string;
};

let pendingNotice: AuthNotice | null = null;

export function setAuthNotice(
  notice: AuthNotice,
): void {
  pendingNotice = notice;
}

export function consumeAuthNotice(): AuthNotice | null {
  const notice = pendingNotice;

  pendingNotice = null;

  return notice;
}

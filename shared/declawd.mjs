// declawd owns the sandbox, login item and Claude gateway around kickflip.
export const declawdHost = (env = process.env) => Boolean(env.DECLAWD && env.DECLAWD_KICKFLIP === '1');
export const hostReason = 'declawd owns the hub login item and Claude gateway';
export const githubHost = (env = process.env) => env.GH_HOST || (env.GITHUB_HOST ?? 'github.com');

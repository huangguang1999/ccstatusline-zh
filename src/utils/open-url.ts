import { spawnSync } from 'node:child_process';
import * as os from 'node:os';

export interface OpenExternalUrlResult {
    success: boolean;
    error?: string;
}

interface OpenCommandPlan {
    command: string;
    args: (url: string) => string[];
    errorPrefix?: string;
}

function runOpenCommand(command: string, args: string[]): string | null {
    const result = spawnSync(command, args, {
        stdio: 'ignore',
        windowsHide: true
    });

    if (result.error) {
        return result.error.message;
    }

    if (result.status !== 0) {
        return `命令退出，状态码 ${result.status}`;
    }

    if (result.signal) {
        return `命令被信号终止：${result.signal}`;
    }

    return null;
}

const PLATFORM_OPEN_PLANS: Record<string, OpenCommandPlan[]> = {
    darwin: [
        {
            command: 'open',
            args: url => [url]
        }
    ],
    win32: [
        {
            command: 'cmd',
            args: url => ['/c', 'start', '', url]
        }
    ],
    linux: [
        {
            command: 'xdg-open',
            args: url => [url],
            errorPrefix: 'xdg-open 失败：'
        },
        {
            command: 'gio',
            args: url => ['open', url],
            errorPrefix: 'gio open 失败：'
        }
    ]
};

export function openExternalUrl(url: string): OpenExternalUrlResult {
    let parsedUrl: URL;

    try {
        parsedUrl = new URL(url);
    } catch {
        return {
            success: false,
            error: 'URL 无效'
        };
    }

    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        return {
            success: false,
            error: '仅支持 http(s) URL'
        };
    }

    const platform = os.platform();
    const plans = PLATFORM_OPEN_PLANS[platform];
    if (!plans) {
        return {
            success: false,
            error: `不支持的平台：${platform}`
        };
    }

    const errors: string[] = [];
    for (const plan of plans) {
        const commandError = runOpenCommand(plan.command, plan.args(url));
        if (!commandError) {
            return { success: true };
        }

        if (plan.errorPrefix) {
            errors.push(`${plan.errorPrefix}${commandError}`);
        } else {
            errors.push(commandError);
        }
    }

    return {
        success: false,
        error: errors.join('; ')
    };
}

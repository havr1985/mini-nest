export const colors = {
    reset: '\x1b[0m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    cyan: '\x1b[36m',
    magenta: '\x1b[35m',
    red: '\x1b[31m',
    gray: '\x1b[90m',
};

export const log = {
    info: (msg: string) => console.log(`${colors.green}[Mini-Nest]${colors.reset} ${msg}`),
    module: (msg: string) => console.log(`${colors.yellow}[Module]${colors.reset} ${msg}`),
    route: (method: string, path: string, handler: string) => {
        const methodColor = {
            'GET': colors.green,
            'POST': colors.yellow,
            'PUT': colors.cyan,
            'PATCH': colors.magenta,
            'DELETE': colors.red,
        }[method] || colors.reset;
        console.log(`${colors.gray}[Router]${colors.reset} ${methodColor}${method.padEnd(7)}${colors.reset} ${path.padEnd(30)} → ${handler}`);
    },
    provider: (name: string) => console.log(`${colors.gray}[Provider]${colors.reset} ${colors.cyan}${name}${colors.reset}`),
};
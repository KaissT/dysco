const isDocker = process.env['PLAYWRIGHT_ENV'] === 'docker';
export const testUrl = isDocker ? 'http://front:80' : 'http://localhost:4200';

import program from './cli.js';
import { jest } from '@jest/globals';

describe('CLI Tests', () => {
    let mockLog;

    beforeEach(() => {
        mockLog = jest.spyOn(console, 'log').mockImplementation(() => {});
    });

    afterEach(() => {
        jest.restoreAllMocks();
    })

    test('should log a colorful greeting', () => {
        program.parse(['node', 'cli.js', 'greet']);

        // Assert that the command triggered a log
        expect(mockLog).toHaveBeenCalledTimes(1);

        // Grab the logged string and strip ANSI color codes using a regex
        const loggedText = mockLog.mock.calls[0][0];
        const plainText = loggedText.replace(
            /[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=]/g,
            ''
        );

        // Test the plain output
        expect(plainText).toBe('Hello from CLI');
    })
})
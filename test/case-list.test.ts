import { describe, it, expect } from 'vitest';
import { generateRowHTML } from '../src/pages/case-list';
import { type CaseDTO } from '../src/types/case';

describe('Basic Case List Tests', () => {
    it('should generate correct HTML for a case row', () => {
        const mockCase: CaseDTO = { 
            id: 'uuid-123',
            caseNumber: 'C123', 
            title: 'Test Case', 
            status: 'DRAFT',
            createdDate: '2026-05-01T10:00:00Z',
            dueDate: '2026-05-10T10:00:00Z'
        };
        
        // This is now an HTMLTableRowElement, not a string[cite: 5]
        const row = generateRowHTML(mockCase);

        // Check textContent to ensure data is rendered securely
        expect(row.textContent).toContain('C123');
        expect(row.textContent).toContain('Test Case');
        expect(row.textContent).toContain('DRAFT');
        
        // Verify the Edit link has the correct encoded URL
        const editLink = row.querySelector('a') as HTMLAnchorElement;
        expect(editLink.href).toContain('id=uuid-123');
    });
});
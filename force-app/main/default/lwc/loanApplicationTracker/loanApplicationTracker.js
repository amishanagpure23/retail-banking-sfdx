import { LightningElement, api, wire } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';

const FIELDS = [
    'Loan_Application__c.Name',
    'Loan_Application__c.Status__c',
    'Loan_Application__c.Type__c',
    'Loan_Application__c.Amount__c',
    'Loan_Application__c.Tenure__c'
];

export default class LoanApplicationTracker extends LightningElement {
    @api recordId;

    loanRecord;
    error;

    @wire(getRecord, { recordId: '$recordId', fields: FIELDS })
    wiredLoanApplication({ error, data }) {
        if (data) {
            this.loanRecord = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.loanRecord = undefined;
        }
    }

    get status() {
        return this.loanRecord?.fields?.Status__c?.value || '';
    }

    get applicationNumber() {
        return this.loanRecord?.fields?.Name?.value || '';
    }

    get loanType() {
        return this.loanRecord?.fields?.Type__c?.value || '';
    }

    get amount() {
        return this.loanRecord?.fields?.Amount__c?.value || '';
    }

    get tenure() {
        return this.loanRecord?.fields?.Tenure__c?.value || '';
    }

    get nextStep() {
        switch (this.status) {
            case 'Draft':
                return 'Complete application details and submit for review.';
            case 'Under Review':
                return 'Application is under internal review.';
            case 'Pending Credit Manager Approval':
                return 'Awaiting Credit Manager approval.';
            case 'Pending VP Approval':
                return 'Awaiting VP approval for high-value loan.';
            case 'Approved':
                return 'Loan approved. Proceed to sanction and loan account creation.';
            case 'Sanctioned':
                return 'Loan sanctioned. EMI schedule / disbursement steps are next.';
            case 'Disbursed':
                return 'Loan amount has been disbursed successfully.';
            case 'Rejected':
                return 'Application has been rejected. Review eligibility or documentation.';
            default:
                return 'Status not available.';
        }
    }
}
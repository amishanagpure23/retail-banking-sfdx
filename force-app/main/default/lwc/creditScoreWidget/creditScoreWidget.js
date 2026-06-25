import { LightningElement, api, wire } from 'lwc';
import getCustomerCreditScore from '@salesforce/apex/CreditScoreWidgetController.getCustomerCreditScore';

export default class CreditScoreWidget extends LightningElement {
    @api recordId;

    customer;
    error;
    creditScore = 0;
    scoreLabel = '';
    progressValue = 0;
    factors = [];
    tips = [];

    @wire(getCustomerCreditScore, { customerId: '$recordId' })
    wiredCustomer({ data, error }) {
        if (data) {
            this.customer = data;
            this.error = undefined;

            this.creditScore = data.Credit_Score__c || 0;
            this.setScoreDetails();
        } else if (error) {
            this.error = error;
            this.customer = undefined;
        }
    }

    setScoreDetails() {
        let score = this.creditScore;
        this.progressValue = Math.min((score / 900) * 100, 100);

        if (score >= 750) {
            this.scoreLabel = 'Excellent';
            this.factors = [
                'Strong repayment history',
                'Low credit risk profile',
                'Good financial discipline'
            ];
            this.tips = [
                'Continue paying EMIs on time',
                'Maintain healthy credit utilization',
                'Avoid unnecessary hard inquiries'
            ];
        } else if (score >= 650) {
            this.scoreLabel = 'Good';
            this.factors = [
                'Mostly timely repayments',
                'Moderate outstanding obligations',
                'Stable credit profile'
            ];
            this.tips = [
                'Reduce outstanding balances',
                'Avoid EMI/payment delays',
                'Keep utilization under control'
            ];
        } else if (score >= 550) {
            this.scoreLabel = 'Fair';
            this.factors = [
                'Some repayment delays may exist',
                'Higher debt impact on score',
                'Moderate credit risk'
            ];
            this.tips = [
                'Pay all dues before due date',
                'Reduce pending loan/card balances',
                'Avoid multiple loan applications together'
            ];
        } else {
            this.scoreLabel = 'Poor';
            this.factors = [
                'Late payments / overdue history',
                'High debt burden',
                'Higher credit risk profile'
            ];
            this.tips = [
                'Clear overdue EMIs immediately',
                'Reduce total outstanding debt',
                'Build consistent on-time payment history'
            ];
        }
    }
}
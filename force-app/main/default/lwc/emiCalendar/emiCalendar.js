import { LightningElement, wire } from 'lwc';
import getEMIs from '@salesforce/apex/EMIController.getEMIs';

export default class EmiCalendar extends LightningElement {
    emiList = [];
    error;

    @wire(getEMIs)
    wiredEMIs({ data, error }) {
        if (data) {
            this.emiList = data.map(item => {
                let statusClass = '';
                let statusVariant = 'base';

                if (item.Status__c === 'Paid') {
                    statusClass = 'paid';
                    statusVariant = 'success';
                } else if (item.Status__c === 'Overdue') {
                    statusClass = 'overdue';
                    statusVariant = 'error';
                } else {
                    statusClass = 'upcoming';
                    statusVariant = 'brand';
                }

                return {
                    ...item,
                    statusClass,
                    statusVariant
                };
            });

            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.emiList = [];
            console.error('Error fetching EMI data:', error);
        }
    }
}
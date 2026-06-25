public with sharing class CreditScoreWidgetController {

    @AuraEnabled(cacheable=true)
    public static Customer__c getCustomerCreditScore(Id customerId) {
        return [
            SELECT Id, Name, Credit_Score__c
            FROM Customer__c
            WHERE Id = :customerId
            LIMIT 1
        ];
    }
}
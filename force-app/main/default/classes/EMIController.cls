public with sharing class EMIController {

    @AuraEnabled(cacheable=true)
    public static List<EMI_Schedule__c> getEMIs() {
        return [
            SELECT Id,
                   Name,
                   Due_Date__c,
                   Amount__c,
                   Principal__c,
                   Interest__c,
                   Status__c
            FROM EMI_Schedule__c
            ORDER BY Due_Date__c ASC
        ];
    }
}
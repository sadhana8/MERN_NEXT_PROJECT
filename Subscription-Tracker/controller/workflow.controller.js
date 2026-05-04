import { createRequire } from "module";
import dayjs from "dayjs";
import Subscription from "../models/subscription.model.js";


const REMINDERS = [ 7, 3, 1 ]; // days before renewal

const require = createRequire(import.meta.url);
const {  serve } = require('@upstash/workflow/express');

export const sendReminders = serve( async(context) => {
   const { subscriptionId } = context.requestPayload;
   const subscription = await fetchSubscription(context, subscriptionId);

   if (!subscription || subscription.status !== 'active')  return;

   const renewalDate = dayjs(subscription.renewalDate);

   if (renewalDate.isBefore(dayjs())){
    console.log(`Renewal date has passed for subscription ${ subscriptionId}. Stopping workflow.`);
    return;
   }
   for (const daysBefore of REMINDERS) {
    const reminderDate = renewalDate.subtract(daysBefore, 'day');

    if (reminderDate.isAfter(dayjs())) {
        await sleepUntilReminder(context, `${daysBefore}-day`, reminderDate);
        await triggerReminder(context, `${daysBefore}-day`);    
    }
}
});

const fetchSubscription = async(context, subscriptionId) => {
    return await context.run('get subscription', () => {
        return Subscription.findById(subscriptionId).populate('user', 'name email');

    });
}


const sleepUntilReminder = async (context, label, date) =>  {
    console.log(`Sleeping until ${label} reminder date: ${date.format()}`);
    await context.sleepUntil(date.toDate());
}

const triggerReminder = async(context, label) => {
    return await context.run(label,() => {
        console.log(`Triggering ${label} reminder for subscription ${context.requestPayload.subscriptionId}`);
        // Implement email sending logic here
    });
}
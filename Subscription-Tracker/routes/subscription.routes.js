import { Router } from "express";
import { authorize } from "../middleware/auth.middleware.js";
import { createSubscription, getUserSubscriptions } from "../controller/subscription.controller.js";

const SubscriptionRouter = Router();

SubscriptionRouter.get('/', (req, res) => {
   res.send({ title: 'GET all subscriptions', message: 'List of all subscriptions' });
});

SubscriptionRouter.get('/:id', (req, res) => {
   res.send({ title: 'GET subscription by ID', message: `Details of subscription with ID ${req.params.id}` });
});

SubscriptionRouter.post('/', authorize, createSubscription);

SubscriptionRouter.put('/:id', (req, res) => {
   res.send({ title: 'Update subscription', message: `Subscription with ID ${req.params.id} updated successfully` });
});

SubscriptionRouter.delete('/:id', (req, res) => {
   res.send({ title: 'Delete subscription', message: `Subscription with ID ${req.params.id} deleted successfully` });
});

SubscriptionRouter.get('/user/:id', authorize, getUserSubscriptions);

SubscriptionRouter.put('/:id/cancel', (req, res) => {
   res.send({ title: 'Cancel subscription', message: `Subscription with ID ${req.params.id} cancelled successfully` });
});

SubscriptionRouter.get('/upcoming-renewals', (req, res) => {
   res.send({ title: 'GET upcoming renewals', message: 'List of subscriptions with upcoming renewals' });
});

export default SubscriptionRouter;
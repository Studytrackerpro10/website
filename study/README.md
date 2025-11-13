# Study Platform (Minimal Next.js + Firebase scaffold)

This is a minimal starter for the student study platform you requested. It implements:

- Next.js frontend (pages router)
- Firebase Authentication (email/password)
- Firestore for user profiles, batches, and enrollments
- Admin panel gated by admin email
- Sample Home, Batch detail, Dashboard, Login/Signup pages

What this scaffold includes

- Firebase initialization in `lib/firebase.js` using the config you provided.
- Sample data in `data/batches.json` for local testing.
- Basic UI components for navigation and batch cards.
- Placeholder notes on payment integration (Razorpay/Stripe).

Quick start

1. Install dependencies:

   npm install

2. Add your Firebase credentials (the project already contains the config you provided in `lib/firebase.js`). Ensure Firestore and Authentication (email/password) are enabled in your Firebase console.

3. Run the dev server:

   npm run dev

4. Open http://localhost:3000

Admin access

- The admin email in the scaffold is `archanakumariak117@gmail.com` — a user who signs up with this email will see the admin panel.

Notes & next steps

- Payments are stubbed. For production, you should implement server-side endpoints to securely create payment orders (Razorpay) or PaymentIntents (Stripe).
- File uploads (notes PDFs) should use Firebase Storage with secure rules.
- Add tests and type checking before production.

If you want, I can now wire a small admin-only create-batch flow and add a demo Firestore seed script. What should I do next?
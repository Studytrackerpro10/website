# React scaffold for Study Platform

This is a minimal React scaffold (non-CRA minimal project) to get started. It intentionally does NOT use Firebase Storage — all files (notes, videos) should be hosted externally (YouTube unlisted, Vimeo, or a file hosting service).

Quick notes:
- Install dependencies (add `react-scripts` or use Vite/Parcel). For a quick start with Create React App, run:

  npm install react-scripts --save-dev
  npm install
  npm start

- Firebase is initialized in `src/firebase.js` and only uses Auth + Firestore.
- Storage is disabled (see `../storage.rules`).

Next steps I can take for you:
- Convert this to a Vite project and provide exact npm commands.
- Add `react-router-dom` for real routing.
- Implement payment integration stubs for Razorpay/Stripe.

import React from 'react';

const Blog = () => {
    return (
        <div>
           <div tabIndex={0} className="collapse collapse-open bg-base-100 border-base-300 border">
  <div className="collapse-title font-semibold">1. What is useState and how does it work in React?</div>
  <div className="collapse-content text-sm">
  Could useState be the way React lets us create and manage a piece of state (a variable that can change) inside a functional component, where calling the setter function causes the component to re-render with the updated state?
  </div>
</div>
           <div tabIndex={0} className="collapse collapse-open bg-base-100 border-base-300 border">
  <div className="collapse-title font-semibold">2. What is the purpose of useEffect in React?</div>
  <div className="collapse-content text-sm">
  Isn't useEffect the tool React provides to handle side effects — like data fetching, subscriptions, or manually changing the DOM — after rendering, so that the UI stays in sync with outside systems?
  </div>
</div>
           <div tabIndex={0} className="collapse collapse-open bg-base-100 border-base-300 border">
  <div className="collapse-title font-semibold">3. What is a custom hook in React and when should you use one?</div>
  <div className="collapse-content text-sm">
  Could a custom hook be a JavaScript function that starts with "use" and allows us to extract and reuse logic between components, especially when multiple components need the same kind of behavior like form handling, fetching, or toggling?
  </div>
</div>
           <div tabIndex={0} className="collapse collapse-open bg-base-100 border-base-300 border">
  <div className="collapse-title font-semibold">4. Difference between controlled and uncontrolled components? Which one is better?</div>
  <div className="collapse-content text-sm">
  Aren't controlled components those where form data is managed by React state, while uncontrolled components let the DOM handle form data by itself, and depending on whether we want maximum control (controlled) or simplicity (uncontrolled), we choose which one fits our situation better?
  </div>
</div>
           <div tabIndex={0} className="collapse collapse-open bg-base-100 border-base-300 border">
  <div className="collapse-title font-semibold">5. Tell us something about useFormStatus() (explore and explain).</div>
  <div className="collapse-content text-sm">
  Could useFormStatus() be a hook (introduced in React Server Components and Next.js 13) that gives us real-time status of a form submission — like knowing if the form is "pending", "success", or "error" — so that we can show loaders, disable buttons, or handle errors smartly during server actions?
  </div>
</div>
        </div>
    );
};

export default Blog;
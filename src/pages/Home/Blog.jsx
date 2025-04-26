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
        </div>
    );
};

export default Blog;
const faqData = [
  {
    id: 1,
    question: 'What is React?',
    answer: 'React is a JavaScript library used to build interactive user interfaces. It allows developers to create reusable components, manage application state, and efficiently update the UI when data changes.'
  },
  {
    id: 2,
    question: 'What are React components?',
    answer: 'Components are reusable building blocks of a React application. Each component can contain its own structure, styling, and logic. They help divide an interface into smaller, manageable pieces that can be reused throughout a project.'
  },
  {
    id: 3,
    question: 'What is the difference between props and state?',
    answer:
      'Props are values passed from a parent component to a child component, while state is data managed inside a component. Props are read-only, whereas state can be updated using functions such as useState, allowing React to re-render the interface when values change.'
  },
  {
    id: 4,
    question: 'What are React Hooks?',
    answer:
      'React Hooks are functions that allow functional components to use React features such as state and lifecycle-related behavior. Common examples include useState for managing state, useEffect for handling side effects, and useContext for accessing shared data.'
  },
  {
    id: 5,
    question: 'What is the purpose of useEffect?',
    answer:
      'The useEffect Hook allows you to perform side effects in React components. It is commonly used for fetching data, working with browser APIs, setting up event listeners, and synchronizing components with external systems. Its dependency array determines when the effect runs.'
  },
  {
    id: 6,
    question: 'Why is component reusability important?',
    answer:
      'Reusable components help keep code organized, reduce duplication, and make applications easier to maintain. Instead of writing the same interface multiple times, you can create one component and customize it using props wherever it is needed.'
  },
  {
    id: 7,
    question: 'How does React update the user interface?',
    answer:
      'When a component state or its props change, React renders the component again and compares the new result with the previous one. It then updates the necessary parts of the DOM to reflect the latest data without rebuilding the entire page.'
  }
];

export default faqData;

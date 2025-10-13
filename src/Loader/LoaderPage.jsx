import React, { useState, useEffect } from 'react';
import Logos from '../assets/images/Loader1.png'; // Adjust the path to your logo image


// Define the LoaderPage component
const LoaderPage = () => {
  const [progress, setProgress] = useState(0); // State for progress bar

  useEffect(() => {
    // Simulate progress
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 10; // Increment by 10%
      if (currentProgress > 100) {
        currentProgress = 100; // Cap at 100%
        clearInterval(interval); // Stop the interval
      }
      setProgress(currentProgress);
    }, 100); // Update every 200ms

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen p-4"
         style={{
           background: '#F2ECE9', // Light blue radial gradient
         }}>
      <div className="flex flex-col items-center space-y-6 backdrop-blur-sm p-8 rounded-[50%] max-w-md w-full transform transition-all duration-300 hover:scale-105">
        {/* Company Logo as the Loader */}
        <img
          src={Logos} // Use the provided logo.png
          alt="Company Logo"
          // Combining pulse for opacity and a subtle bounce/scale for movement
          className="w-40 h-auto mb-4 animate-pulse-and-bounce " // Custom animation class
          onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/160x50/E0E0E0/333333?text=Logo'; }} // Fallback for logo
        />

        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4 overflow-hidden">
          <div
            className="bg-[#6B4B3E] h-2.5 rounded-full transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Optional: Displaying progress percentage */}
        <p className="text-gray-600 text-sm mt-2">{progress}% Loaded</p>
      </div>
    </div>
  );
};

// Export the component as default
export default LoaderPage;

// To use this component in your App.js or main component:
// import React, { useState, useEffect } from 'react';
// import LoaderPage from './LoaderPage'; // Assuming LoaderPage.js is in the same directory

// function App() {
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     // Simulate a loading process that takes 3 seconds
//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 3000);

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div className="App">
//       {isLoading ? (
//         <LoaderPage />
//       ) : (
//         // Your main application content goes here
//         <div className="text-center p-8">
//           <h1 className="text-3xl font-bold text-green-600">Welcome to the App!</h1>
//           <p className="mt-4 text-gray-800">Content loaded successfully.</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;

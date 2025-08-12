import React from 'react'

const ReactAndReactNative = () => {
  return (
     <>
      {/* part-1 */}
     <div className="p-4">
     <div className="my-2 text-2xl font-bold">
     <h1>Difference between React and React Native</h1>
     </div>

     <div className="text-xl">
       <table className=" table-auto border-collapse border-4 border-black w-auto">
         <thead className="bg-gray-400">
           <tr >
             <th className="border-1 border-black-400 px-4 py-2 text-center w-1/2">React</th>
             <th className="border-1 border-black-400 px-4 py-2 text-center  w-1/2">React Native</th>
           </tr>
         </thead>
         <tbody className="bg-white">
           <tr>
             <td className="border border-gray-400 px-4 py-2  w-1/2">1.React is a library.</td>
             <td className="border border-gray-400 px-4 py-2  w-1/2">1.React Native is a framework.</td>
           </tr>
           <tr className="bg-gray-300">
             <td className="border border-gray-400 px-4 py-2  w-1/2">2.React is used for building web interfaces.</td>
             <td className="border border-gray-400 px-4 py-2  w-1/2">2.React Native is used for building mobile applications.</td>
           </tr>
           <tr className="bg-white">
             <td className="border border-gray-400 px-4 py-2  w-1/2">3.Run on web browsers.</td>
             <td className="border border-gray-400 px-4 py-2  w-1/2">3.Run on ios and Android platforms.</td>
           </tr>
           <tr className="bg-gray-300">
             <td className="border border-gray-400 px-4 py-2  w-1/2">4.HTML and CSS are used for UI.</td>
             <td className="border border-gray-400 px-4 py-2  w-1/2">4.Native UI Components are used for UI.</td>
           </tr>
           <tr className="bg-gray-300">
             <td className="border border-gray-400 px-4 py-2  w-1/2">5.Deployed as web applications.</td>
             <td className="border border-gray-400 px-4 py-2  w-1/2">5.Deployed through app stores (Ex:App Store,Google Play Store).</td>
           </tr>
         </tbody>
       </table>
     </div>
   </div>
     </>
   
  )
}

export default ReactAndReactNative

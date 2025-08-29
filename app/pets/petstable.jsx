import React from "react";

const petstable = () => {
  return (
    <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
      <td className="px-6 py-4">1</td>
      <td className="px-6 py-4">Buddy</td>
      <td className="px-6 py-4">Dog</td>
      <td className="px-6 py-4">3</td>
      <td className="px-6 py-4">Golden Retriever</td>
      <td className="px-6 py-4">
        <span className="text-green-600 dark:text-green-400 font-medium">
          Available
        </span>
      </td>
    </tr>
  );
};

export default petstable;

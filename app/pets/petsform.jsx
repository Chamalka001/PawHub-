"use client";
import { useState } from "react";
import PetsTable from './petstable';

function petsform() {
  return (
    <>
      <form className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Pet Name"
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="type"
          placeholder="Type (Dog, Cat)"
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="breed"
          placeholder="Breed"
          className="w-full p-2 border rounded"
        />
        <select name="status" className="w-full p-2 border rounded">
          <option value="Available">Available</option>
          <option value="Adopted">Adopted</option>
        </select>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Save Pet
        </button>
      </form>

      <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-10">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          {/* Table Header */}
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">
                ID
              </th>
              <th scope="col" className="px-6 py-3">
                Pet Name
              </th>
              <th scope="col" className="px-6 py-3">
                Type
              </th>
              <th scope="col" className="px-6 py-3">
                Age
              </th>
              <th scope="col" className="px-6 py-3">
                Breed
              </th>
              <th scope="col" className="px-6 py-3">
                Status
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            <PetsTable/>
            <PetsTable/>
            <PetsTable/>
          </tbody>
        </table>
      </div>
    </>
  );
}

export default petsform;

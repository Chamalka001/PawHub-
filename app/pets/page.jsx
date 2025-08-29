import React from 'react'
import PetsForm from "./petsform";

function page() {
  return (
    <div className="max-w-2xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Add a Pet</h1>
      <PetsForm />
    </div>

    
  )
}

export default page

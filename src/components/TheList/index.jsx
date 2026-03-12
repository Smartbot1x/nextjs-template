"use client";

import { useRef } from "react";
import { deleteItem } from "@/lib/dal";

export default function TheList() {
  console.log("listen renderes");
  const dialogRef = useRef(null);

  const handleDelete = () => {
    deleteItem();
    dialogRef.current.close();
  };

  const handleDialog = () => {
    dialogRef.current.showModal();
  };

  const handleDismiss = () => {
    dialogRef.current.close();
  };

  return (
    <>
      <ul>
        <li>
          noget data{" "}
          <button onClick={handleDialog} className="p-2 rounded bg-red-600">
            slet
          </button>
        </li>
        <li>
          noget andet data{" "}
          <button onClick={handleDialog} className="p-2 rounded bg-red-600">
            slet
          </button>
        </li>
      </ul>
      <dialog
        ref={dialogRef}
        className="m-auto p-4 backdrop:bg-gray-700 backdrop:opacity-80"
      >
        <h3>Er du sikker?</h3>
        <p>du er ved at slette noget... dette kan ikke fortrydes!</p>

        <button onClick={handleDismiss}>Annuller</button>
        <button onClick={handleDelete} className="p-2 rounded bg-red-600">
          slet
        </button>
      </dialog>
    </>
  );
}

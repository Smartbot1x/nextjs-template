"use client";

import { useActionState } from "react";
import NewEventAction from "./action";

export default function NewEventForm() {
  const [formState, formAction, isPending] = useActionState(NewEventAction, {});

  return (
    <form
      action={formAction}
      className="flex flex-col gap-4 p-6 max-w-md mx-auto"
    >
      <div className="flex flex-col gap-1">
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium text-gray-700">Titel</span>
          <input
            type="text"
            name="title"
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </label>
        <span></span>
      </div>
      <div className="flex flex-col gap-1">
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium text-gray-700">Billede</span>
          <input
            type="file"
            name="title"
            className="px-3 py-2 border border-gray-300 rounded-md file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </label>
        <span></span>
      </div>
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
      >
        Opret
      </button>
    </form>
  );
}

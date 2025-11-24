export default function EditorPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 shadow">
        <div className="px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">P&ID Editor</h1>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700">
              Save
            </button>
            <button className="px-4 py-2 bg-green-600 rounded hover:bg-green-700">
              Export
            </button>
          </div>
        </div>
      </header>

      <main className="h-[calc(100vh-64px)] flex">
        <div className="flex-1 bg-gray-700">
          <div className="w-full h-full flex items-center justify-center">
            <p className="text-gray-400">Canvas will be rendered here</p>
          </div>
        </div>

        <aside className="w-80 bg-gray-800 border-l border-gray-700 p-4">
          <h2 className="text-lg font-semibold mb-4">Component Inspector</h2>
          <p className="text-gray-400 text-sm">
            Select a component to view properties
          </p>
        </aside>
      </main>
    </div>
  )
}

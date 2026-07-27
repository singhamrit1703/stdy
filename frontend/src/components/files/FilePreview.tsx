import {
  Download,
  FileCode2,
  FileText,
  MoreHorizontal,
  Save,
} from "lucide-react";

function FilePreview() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
        <div className="flex items-center gap-3">
          <FileCode2
            size={20}
            className="text-blue-400"
          />

          <div>
            <h2 className="font-semibold text-white">
              main.cpp
            </h2>

            <p className="text-sm text-zinc-500">
              Day 1
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white">
            <Save size={18} />
          </button>

          <button className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white">
            <Download size={18} />
          </button>

          <button className="rounded-lg p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white">
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>

      <div className="flex border-b border-zinc-800 bg-zinc-950">
        <button className="flex items-center gap-2 border-b-2 border-blue-500 px-5 py-3 text-sm font-medium text-white">
          <FileCode2 size={16} />
          main.cpp
        </button>

        <button className="flex items-center gap-2 px-5 py-3 text-sm text-zinc-500 transition hover:text-white">
          <FileText size={16} />
          notes.md
        </button>
      </div>

      <div className="flex-1 overflow-auto bg-[#1e1e1e] p-6 font-mono text-sm">
        <pre className="leading-7 text-zinc-300">
{`#include <bits/stdc++.h>
using namespace std;

int main() {

    cout << "Welcome to StudyOS";

    return 0;
}`}
        </pre>
      </div>

      <div className="flex items-center justify-between border-t border-zinc-800 bg-zinc-950 px-6 py-3 text-sm">
        <div className="flex items-center gap-6 text-zinc-500">
          <span>C++</span>
          <span>UTF-8</span>
          <span>Ln 1, Col 1</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-green-500" />

          <span className="text-green-400">
            Saved
          </span>
        </div>
      </div>
    </div>
  );
}

export default FilePreview;
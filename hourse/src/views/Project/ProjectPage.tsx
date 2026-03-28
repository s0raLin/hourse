import { useState } from "react";
import Pagination from "../../components/Pagination";
import Card from "../../components/Card";

export default function ProjectPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 5;

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <h1 className="text-2xl font-bold py-1 pl-6">Project</h1>
      <div className="flex w-full flex-col">
        <div className="divider" />
      </div>
      <div className="flex-1 grid grid-cols-2 gap-10 p-6 place-items-center">
        <Card />
        <Card />
      </div>
      <div className="flex justify-center py-4">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}


import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { SubPage } from "../types";

interface SubPagesListProps {
  pages: SubPage[];
  isEnglish: boolean;
  onEdit: (page: SubPage) => void;
  onDelete: (pageId: string) => void;
}

export const SubPagesList = ({
  pages,
  isEnglish,
  onEdit,
  onDelete
}: SubPagesListProps) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{isEnglish ? "Page Title" : "عنوان الصفحة"}</TableHead>
          <TableHead className="w-[100px]">{isEnglish ? "Actions" : "إجراءات"}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {pages.map((page) => (
          <TableRow key={page.id}>
            <TableCell>{page.content[isEnglish ? 'en' : 'ar'].title}</TableCell>
            <TableCell>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(page)}
                >
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(page.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

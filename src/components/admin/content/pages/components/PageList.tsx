
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { SubPage } from "../../types";

interface PageListProps {
  pages: SubPage[];
  isEnglish: boolean;
  onEdit: (page: SubPage) => void;
  onDelete: (pageId: string) => void;
}

export const PageList = ({
  pages,
  isEnglish,
  onEdit,
  onDelete
}: PageListProps) => {
  return (
    <Card className="p-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{isEnglish ? "Title" : "العنوان"}</TableHead>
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
    </Card>
  );
};

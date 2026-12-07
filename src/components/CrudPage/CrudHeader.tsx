import { Plus } from 'lucide-react';
import { Button, PageHeader } from '../ui';

interface CrudHeaderProps {
  title: string;
  subtitle: string;
  addLabel: string;
  onAddClick: () => void;
}

export default function CrudHeader({
  title,
  subtitle,
  addLabel,
  onAddClick,
}: CrudHeaderProps) {
  return (
    <PageHeader
      className="mb-5"
      title={title}
      subtitle={subtitle}
      actions={
        <Button onClick={onAddClick} size="sm">
          <Plus size={14} />
          {addLabel}
        </Button>
      }
    />
  );
}

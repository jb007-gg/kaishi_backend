
import { NewsEditor } from '../../editor/page';

export default function EditNewsPage({ params }: { params: { id: string } }) {
  return <NewsEditor articleId={params.id} />;
}

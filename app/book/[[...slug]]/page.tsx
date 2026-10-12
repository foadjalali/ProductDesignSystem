import BookReader from '@/components/BookReader';
import book from '@/content/book.json';
import fa from '@/content/book.fa.json';
export default function BookPage() {
  return <BookReader book={{ ...book, translations: { fa } }} />;
}

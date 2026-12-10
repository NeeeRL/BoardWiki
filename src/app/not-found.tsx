import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="simple-page">
      <h1>404 ページが見つかりません</h1>
      <Button href="/">ホームに戻る</Button>
    </Container>
  );
}

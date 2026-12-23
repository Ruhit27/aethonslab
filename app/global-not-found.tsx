import StudioLayout from "./(studio)/layout";
import NotFound from "./(studio)/not-found";

export { metadata, viewport } from "./(studio)/layout";

// The app has two root layouts, so unknown addresses need this file to get the studio 404.
export default function GlobalNotFound() {
  return (
    <StudioLayout>
      <NotFound />
    </StudioLayout>
  );
}

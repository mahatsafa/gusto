export const dynamic = "force-static";

export async function GET() {
  return new Response(
    `# Bima Gusto Mahatsafa\nProyek dan profil publik Gusto. Website: https://mahatsafa.vercel.app , portfolio: https://gustomahatsafa.vercel.app , repo: https://github.com/mahatsafa`,
    {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    },
  );
}

import { Main } from './home/main';
import { Top } from './home/top';
import { Slogans } from './home/slogans';
import { Users } from './home/users';
import { Carrousel } from './home/carrousel';

export function Home() {
  return (
    <main className="flex flex-col">
      <Main />
      <Top />
      <Slogans />
      <Users />
      <Carrousel />
    </main>
  );
}

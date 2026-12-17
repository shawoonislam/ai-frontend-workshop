import Presentation from './Presentation';
import PresenterWindow from './PresenterWindow';
import { currentRoute } from './routes';

export default function App() {
  return currentRoute() === 'presenter' ? <PresenterWindow /> : <Presentation />;
}

import { randIntFromInterval } from '@/lib/legacy-utils/random';

export const generatePort = () => randIntFromInterval(1024, 65535);


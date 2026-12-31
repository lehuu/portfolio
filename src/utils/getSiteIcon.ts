import { getImage } from 'astro:assets';
import favicon from '../icons/favicon.png';

// Resizes the 512px source icon so browsers never download more than they need
const getSiteIcon = async (size: number) => {
  const { src } = await getImage({ src: favicon, width: size, height: size, format: 'png' });
  return src;
};

export default getSiteIcon;

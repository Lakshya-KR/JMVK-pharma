// Icon set: Lucide (consistent 24px grid, rounded strokes). Named exports keep
// the API the pages already use; WhatsApp stays as its official brand glyph.
import {
  ArrowRight as LArrowRight,
  BookOpen,
  Check,
  ChevronLeft as LChevronLeft,
  ChevronRight as LChevronRight,
  Download,
  FlaskConical,
  House,
  LayoutGrid,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Pill,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Truck,
  X,
} from 'lucide-react';

const make = (Icon, size, strokeWidth = 2) => {
  const C = (p) => <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" {...p} />;
  C.displayName = Icon.displayName;
  return C;
};

export const SearchIcon = make(Search, 20, 2.2);
export const ArrowRight = make(LArrowRight, 18, 2.2);
export const MenuIcon = make(Menu, 24);
export const CloseIcon = make(X, 24, 2.2);
export const PhoneIcon = make(Phone, 18);
export const MailIcon = make(Mail, 18);
export const PinIcon = make(MapPin, 18);
export const CheckIcon = make(Check, 18, 2.4);
export const FlaskIcon = make(FlaskConical, 22);
export const ShieldIcon = make(ShieldCheck, 22);
export const BookIcon = make(BookOpen, 22);
export const TruckIcon = make(Truck, 22);
export const DownloadIcon = make(Download, 18, 2.2);
export const ChevronLeft = make(LChevronLeft, 22, 2.2);
export const ChevronRight = make(LChevronRight, 22, 2.2);
export const HomeIcon = make(House, 22);
export const GridIcon = make(LayoutGrid, 22);
export const ChatIcon = make(MessageCircle, 22);
export const FilterIcon = make(SlidersHorizontal, 18, 2.2);
export const PillIcon = make(Pill, 20);
export const PlusIcon = make(Plus, 16, 2.4);
export const StarIcon = (p) => <Star size={28} strokeWidth={1.5} fill="currentColor" aria-hidden="true" {...p} />;

export const WhatsAppIcon = (p) => (<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" {...p}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z" /></svg>);

'use client';

import { toast } from 'sonner';

export interface BriefDetailItem {
  id: string;
  type: string;
  titleEn: string;
  titleBn: string;
  descEn: string;
  descBn: string;
  verdictEn?: string;
  verdictBn?: string;
  pointsEn: string[];
  pointsBn: string[];
  refsEn: string[];
  refsBn: string[];
}

export function buildBriefShareCaption(item: BriefDetailItem, isBn: boolean): string {
  const title = isBn ? item.titleBn : item.titleEn;
  const desc = isBn ? item.descBn : item.descEn;
  const points = (isBn ? item.pointsBn : item.pointsEn)
    .slice(0, 3)
    .map((p, i) => `${i + 1}. ${p}`)
    .join('\n');

  const tagline = isBn
    ? 'বিবাদ ছেড়ে সমাধান নিন, যাচাইকৃত ইলমে সাজান দ্বীন।'
    : 'Leave the Noise Behind — Verified Light Keeps Faith Aligned.';

  return `${title}\n\n${desc}\n\n${points}\n\n— Ummah Thoughts | ${tagline}`;
}

export function getShareUrl(itemId: string): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.searchParams.set('brief', itemId);
  return url.toString();
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback
    }
  }
  if (typeof document !== 'undefined') {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
  return false;
}

export async function shareBriefItem(item: BriefDetailItem, isBn: boolean): Promise<void> {
  const title = isBn ? item.titleBn : item.titleEn;
  const caption = buildBriefShareCaption(item, isBn);
  const url = getShareUrl(item.id);
  const fullShareText = `${caption}\n${url}`;

  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({
        title,
        text: caption,
        url,
      });
      return;
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') return;
    }
  }

  const copied = await copyToClipboard(fullShareText);
  if (copied) {
    toast.success(
      isBn
        ? 'শিরোনাম ও ক্যাপশন কপি হয়েছে! এখন ফেসবুক বা যেকোনো জায়গায় পেস্ট করে শেয়ার করুন।'
        : 'Headline & caption copied! Paste to share on Facebook or anywhere.'
    );
  } else {
    toast.info(
      isBn
        ? 'শেয়ার করতে “দেখুন” থেকে সরাসরি Facebook / WhatsApp বাটন ব্যবহার করুন।'
        : 'Open “View” to share directly via Facebook or WhatsApp.'
    );
  }
}

export function openFacebookShare(item: BriefDetailItem, isBn: boolean): void {
  const url = encodeURIComponent(getShareUrl(item.id));
  const quote = encodeURIComponent(buildBriefShareCaption(item, isBn));
  window.open(
    `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${quote}`,
    '_blank',
    'noopener,noreferrer'
  );
}

export function openWhatsAppShare(item: BriefDetailItem, isBn: boolean): void {
  const url = getShareUrl(item.id);
  const text = encodeURIComponent(`${buildBriefShareCaption(item, isBn)}\n\n${url}`);
  window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
}

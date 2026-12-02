import { useEffect, useState } from 'react';

export const APK_DOWNLOAD_PATH = '/downloads/de-mano-en-mano.apk';

export function useApkAvailability() {
  const [apkAvailable, setApkAvailable] = useState(false);
  const [apkCheckFailed, setApkCheckFailed] = useState(false);

  useEffect(() => {
    let isActive = true;

    fetch(APK_DOWNLOAD_PATH, { method: 'HEAD', cache: 'no-store' })
      .then((response) => {
        const contentType = response.headers.get('content-type')?.toLowerCase() ?? '';
        if (isActive) {
          setApkAvailable(response.ok && !contentType.includes('text/html'));
        }
      })
      .catch(() => {
        if (isActive) {
          setApkCheckFailed(true);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  return { apkAvailable, apkCheckFailed };
}

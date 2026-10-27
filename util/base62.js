const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export function encodeBase62(num) {
  if (num === 0) return chars[0];

  let result = "";

  while (num > 0) {
    result = chars[num % 62] + result;
    num = Math.floor(num / 62);
  }

  return result;
}

export function decodeBase62(str) {
  let num = 0;

  for (const ch of str) {
    num = num * 62 + chars.indexOf(ch);
  }

  return num;
}

export function extractIdFromVideo( file ) {
  if ( file == null || file.length == 0 ) {
    return null;
  }
  const fileName = file.substr(0, file.lastIndexOf(".") );
  if ( !fileName ) {
    return null;
  }

  const confIndex = fileName.indexOf("▼");
  const idIndex = fileName.indexOf("›") + 1;
  
  if ( idIndex == 0 ) {
    return null;
  }

  const idBase62 = fileName.substr( idIndex, confIndex != -1 ? ( confIndex - idIndex  ) : undefined );
  console.log( idBase62 )
  const fileId = decodeBase62( idBase62 );
  return fileId;
}
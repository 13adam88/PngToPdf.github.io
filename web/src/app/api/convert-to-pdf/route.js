import { upload } from "@/app/api/utils/upload";

export async function POST(request) {
  try {
    const { imageUrl, fileName } = await request.json();
    
    if (!imageUrl || !fileName) {
      return Response.json(
        { error: 'Missing imageUrl or fileName' },
        { status: 400 }
      );
    }

    // Fetch the image from the URL
    const imageResponse = await fetch(imageUrl);
    if (!imageResponse.ok) {
      return Response.json(
        { error: 'Failed to fetch image' },
        { status: 400 }
      );
    }

    const imageBuffer = await imageResponse.arrayBuffer();
    
    // Create a simple PDF with the PNG image
    // This is a basic PDF creation - in a real app you might use a PDF library
    const pdfContent = createPDFWithImage(imageBuffer, fileName);
    
    // Upload the generated PDF
    const { url: pdfUrl, error: uploadError } = await upload({
      buffer: Buffer.from(pdfContent),
    });

    if (uploadError) {
      return Response.json(
        { error: 'Failed to upload PDF: ' + uploadError },
        { status: 500 }
      );
    }

    return Response.json({
      pdfUrl,
      fileName
    });

  } catch (error) {
    console.error('PDF conversion error:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function createPDFWithImage(imageBuffer, fileName) {
  // This is a very basic PDF structure that embeds a PNG image
  // In a production app, you'd want to use a proper PDF library like PDFKit or jsPDF
  
  const pdfHeader = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/Resources <<
  /XObject <<
    /Im1 4 0 R
  >>
>>
/MediaBox [0 0 612 792]
/Contents 5 0 R
>>
endobj

4 0 obj
<<
/Type /XObject
/Subtype /Image
/Width 400
/Height 300
/ColorSpace /DeviceRGB
/BitsPerComponent 8
/Filter /FlateDecode
/Length ${imageBuffer.byteLength}
>>
stream
`;

  const pdfContent = `
endstream
endobj

5 0 obj
<<
/Length 44
>>
stream
q
400 0 0 300 106 246 cm
/Im1 Do
Q
endstream
endobj

xref
0 6
0000000000 65535 f 
0000000015 00000 n 
0000000068 00000 n 
0000000125 00000 n 
0000000259 00000 n 
0000000${(400 + imageBuffer.byteLength).toString().padStart(6, '0')} 00000 n 
trailer
<<
/Size 6
/Root 1 0 R
>>
startxref
${450 + imageBuffer.byteLength}
%%EOF`;

  // Combine header, image data, and footer
  const headerBytes = new TextEncoder().encode(pdfHeader);
  const footerBytes = new TextEncoder().encode(pdfContent);
  
  const result = new Uint8Array(headerBytes.length + imageBuffer.byteLength + footerBytes.length);
  result.set(headerBytes, 0);
  result.set(new Uint8Array(imageBuffer), headerBytes.length);
  result.set(footerBytes, headerBytes.length + imageBuffer.byteLength);
  
  return result;
}
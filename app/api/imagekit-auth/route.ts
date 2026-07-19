import ImageKit from "imagekit"
import { NextResponse } from "next/server";

export async function GET() {
    try{
        const publicKey = process.env.NEXT_PUBLIC_PUBLIC_KEY;
        const privateKey = process.env.PRIVATE_KEY;
        const urlEndpoint = process.env.NEXT_PUBLIC_URL_ENDPOINT;

        if (!publicKey || !privateKey || !urlEndpoint) {
            return NextResponse.json(
                {error: "ImageKit environment variables are missing"},
                {status:500}
            )
        }

        const imagekit = new ImageKit({
            publicKey,
            privateKey,
            urlEndpoint,
        });
        const authenticationParameters = imagekit.getAuthenticationParameters();
        return NextResponse.json(authenticationParameters);
    } catch{
        return NextResponse.json(
            {error: "Imagekit Auth Failed"},
            {status:500}
        )
    }



}

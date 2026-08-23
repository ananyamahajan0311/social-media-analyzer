from dotenv import load_dotenv

load_dotenv()
from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware

from services.extractor import extract_text
from services.analyzer import analyze_text
from services.sentiment import analyze_sentiment
from services.rewriter import rewrite_post


app = FastAPI(title="Social Media Content Analyzer")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "Social Media Content Analyzer API"}


@app.post("/extract")
async def extract(file: UploadFile = File(...)):

    allowed = (".pdf", ".png", ".jpg", ".jpeg")

    if not file.filename.lower().endswith(allowed):
        raise HTTPException(
            status_code=400,
            detail="Only PDF, PNG and JPG files are supported."
        )

    try:
        file_bytes = await file.read()

        if not file_bytes:
            raise HTTPException(
                status_code=400,
                detail="Uploaded file is empty."
            )

        text = extract_text(file_bytes, file.filename)

        if not text:
            raise HTTPException(
                status_code=422,
                detail="No text could be extracted from the file."
            )

        return {
            "filename": file.filename,
            "text": text,
            "characters": len(text),
            "words": len(text.split())
        }

    except HTTPException:
        raise

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Processing failed: {str(e)}"
        )

@app.post("/analyze")
async def analyze(
    file: UploadFile = File(...),
    platform: str = Form(...)
):
    allowed = (".pdf", ".png", ".jpg", ".jpeg")

    if not file.filename.lower().endswith(allowed):
        raise HTTPException(
            status_code=400,
            detail="Only PDF, PNG and JPG files are supported."
        )

    if platform.lower() not in ["linkedin", "instagram", "x"]:
        raise HTTPException(
            status_code=400,
            detail="Platform must be LinkedIn, Instagram or X."
        )

    try:
        file_bytes = await file.read()

        text = extract_text(file_bytes, file.filename)

        if not text:
            raise HTTPException(
                status_code=422,
                detail="No text could be extracted."
            )

        result = analyze_text(text, platform)

        sentiment = analyze_sentiment(text)
        result["sentiment"] = sentiment
        result["text"] = text

        return result

    except HTTPException:
        raise

    except Exception as e:
        print("ANALYSIS ERROR:", repr(e))
        import traceback
        traceback.print_exc()

        raise HTTPException(
            status_code=500,
            detail=f"Analysis failed: {str(e)}"
        )

@app.post("/rewrite")
async def rewrite(
    file: UploadFile = File(...),
    platform: str = Form(...)
):
    try:
        file_bytes = await file.read()

        text = extract_text(
            file_bytes,
            file.filename
        )

        if not text:
            raise HTTPException(
                status_code=422,
                detail="No text could be extracted."
            )

        result = rewrite_post(text, platform)

        return result

    except HTTPException:
        raise

    except Exception as e:
        print("REWRITE ERROR:", repr(e))

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
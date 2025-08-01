import os
from dotenv import load_dotenv
import google.genai as genai
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
import json

load_dotenv()

GEMINI_API_KEY = os.getenv('GEMINI_API_KEY', 'YOUR_GEMINI_API_KEY')
GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent'


class AskLLMView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            question = request.data.get('question')
            if not question:
                return Response({'error': 'No question provided.'}, status=status.HTTP_400_BAD_REQUEST)

            client = genai.Client()
            response = client.models.generate_content(
                model="gemini-2.5-flash",
                contents=question
            )
            return Response({'answer': response.text})
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

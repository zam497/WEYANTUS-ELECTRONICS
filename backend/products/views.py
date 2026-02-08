from rest_framework import viewsets
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Category, Product
from .serializers import CategorySerializer, ProductSerializer


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for categories with nested products
    """
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    lookup_field = 'slug'


class ProductViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint for products
    """
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    
    def get_queryset(self):
        queryset = Product.objects.all()
        category_slug = self.request.query_params.get('category', None)
        if category_slug:
            queryset = queryset.filter(category__slug=category_slug)
        return queryset


@api_view(['GET'])
def api_overview(request):
    """
    API Overview endpoint
    """
    api_urls = {
        'Categories List': '/api/categories/',
        'Category Detail': '/api/categories/<slug>/',
        'Products List': '/api/products/',
        'Product Detail': '/api/products/<id>/',
        'Products by Category': '/api/products/?category=<slug>',
    }
    return Response(api_urls)
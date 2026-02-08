from django.core.management.base import BaseCommand
from products.models import Category, Product


class Command(BaseCommand):
    help = 'Populate database with initial product data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Clearing existing data...')
        Product.objects.all().delete()
        Category.objects.all().delete()

        self.stdout.write('Creating categories...')
        
        # Create categories
        powerbanks = Category.objects.create(
            name='Power Banks',
            slug='powerbanks',
            description='High capacity power banks from 10,000mAh to 50,000mAh with fast charging'
        )
        
        earphones = Category.objects.create(
            name='Earphones',
            slug='earphones',
            description='Premium wireless earphones with long battery life and crystal clear sound'
        )
        
        smartwatches = Category.objects.create(
            name='Smartwatches',
            slug='smartwatches',
            description='Feature-packed smartwatches with fitness tracking and waterproof design'
        )
        
        cameras = Category.objects.create(
            name='Security Cameras',
            slug='cameras',
            description='Advanced security systems with 2-way audio and high-quality recording'
        )
        
        speakers = Category.objects.create(
            name='Speakers',
            slug='speakers',
            description='High-fidelity speakers with powerful sound and long-lasting battery'
        )

        self.stdout.write('Creating products...')
        
        # Power Banks
        Product.objects.create(
            category=powerbanks,
            name='Fast14max 10,000mAh',
            price=1800,
            image='/images/pb-10000.jpeg',
            specs=['10000mAh', '3 USB ports', 'Fast Charge 22.5W']
        )
        
        Product.objects.create(
            category=powerbanks,
            name='Fast209 20,000mAh',
            price=2400,
            image='/images/pb-20000.jpeg',
            specs=['20000mAh', '4 USB ports', 'Fast Charge 22.5W']
        )
        
        Product.objects.create(
            category=powerbanks,
            name='Fast309 30,000mAh',
            price=3200,
            image='/images/pb-30000.jpeg',
            specs=['30000mAh', '4 USB ports', 'Fast Charge 22.5W']
        )
        
        Product.objects.create(
            category=powerbanks,
            name='FastH40 40,000mAh',
            price=4100,
            image='/images/pb-40000.jpeg',
            specs=['40000mAh', '4 USB ports', 'Fast Charge 22.5W']
        )
        
        Product.objects.create(
            category=powerbanks,
            name='FastH50 50,000mAh',
            price=5400,
            image='/images/pb-50000.jpeg',
            specs=['50000mAh', '4 USB ports', 'Fast Charge 22.5W']
        )
        
        # Earphones
        Product.objects.create(
            category=earphones,
            name='X20 Pro',
            price=2300,
            image='/images/ep-X20.jpeg',
            specs=['300mAh', '5h call time', '4h music time']
        )
        
        Product.objects.create(
            category=earphones,
            name='Blue P12',
            price=2100,
            image='/images/ep-P12.jpeg',
            specs=['200mAh', '3.2h talk time', '4h music time']
        )
        
        Product.objects.create(
            category=earphones,
            name='Blue p13',
            price=2300,
            image='/images/ep-P13.jpeg',
            specs=['200mAh', '4h talk time', '4.2h music time']
        )
        
        Product.objects.create(
            category=earphones,
            name='Blue P15',
            price=2500,
            image='/images/ep-P15.jpeg',
            specs=['300mAh', '4.5h talk time', '5h music time']
        )
        
        Product.objects.create(
            category=earphones,
            name='Bottle 2',
            price=2500,
            image='/images/ep-B2.jpeg',
            specs=['300mAh', '4h talk time', '8h music time']
        )
        
        # Smartwatches
        Product.objects.create(
            category=smartwatches,
            name='SQ-18',
            price=5800,
            image='/images/sm-18.jpeg',
            specs=['waterproof', '10 days use', 'scratch resistance']
        )
        
        Product.objects.create(
            category=smartwatches,
            name='HainoTeko-20',
            price=5200,
            image='/images/sm-20.jpeg',
            specs=['waterproof', '20 days use', 'built-in 1GB memory']
        )
        
        # Security Cameras
        Product.objects.create(
            category=cameras,
            name='NVS8-8',
            price=4500,
            image='/images/cm-8.jpeg',
            specs=['2-way audio', '500gb hard drive']
        )
        
        Product.objects.create(
            category=cameras,
            name='NVS11-4',
            price=4000,
            image='/images/cm-4.jpeg',
            specs=['4 channels', '500gb hard drive']
        )
        
        # Speakers
        Product.objects.create(
            category=speakers,
            name='S128 Pro',
            price=5000,
            image='/images/sp-128.jpeg',
            specs=['built in lithium battery', 'use high fidelity speakers']
        )
        
        Product.objects.create(
            category=speakers,
            name='S128 MAX',
            price=12000,
            image='/images/sp-128m.jpeg',
            specs=['built in lithium battery', 'use high fidelity speakers', 'has two mics']
        )

        self.stdout.write(self.style.SUCCESS('Successfully populated database!'))
        self.stdout.write(f'Created {Category.objects.count()} categories')
        self.stdout.write(f'Created {Product.objects.count()} products')
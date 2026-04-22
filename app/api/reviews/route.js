import { NextResponse } from 'next/server'
import connectDB from '../../../lib/mongodb'
import Review from '../../../models/Review'
// POST /api/reviews - Create a new review
export async function POST(request) {
  try {
    await connectDB()

    const body = await request.json()
    const { name, email, phone, profession, product, review, rating } = body

    // Server-side validation
    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, error: 'Name is required' },
        { status: 400 }
      )
    }

    if (!product || !product.trim()) {
      return NextResponse.json(
        { success: false, error: 'Product name is required' },
        { status: 400 }
      )
    }

    if (!review || !review.trim()) {
      return NextResponse.json(
        { success: false, error: 'Review text is required' },
        { status: 400 }
      )
    }

    if (!rating || rating < 1 || rating > 5) {
      return NextResponse.json(
        { success: false, error: 'Rating must be between 1 and 5' },
        { status: 400 }
      )
    }

    const newReview = await Review.create({
      name: name.trim(),
      email: email?.trim() || '',
      phone: phone?.trim() || '',
      profession: profession || [],
      product: product.trim(),
      review: review.trim(),
      rating: Number(rating),
    })

    return NextResponse.json(
      { success: true, data: newReview },
      { status: 201 }
    )
  } catch (error) {
    console.error('POST /api/reviews error:', error)

    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message)
      return NextResponse.json(
        { success: false, error: messages.join(', ') },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// GET /api/reviews - Fetch all reviews (admin protected)
export async function GET(request) {
  try {
    // Basic admin protection via secret header or query param
    const { searchParams } = new URL(request.url)
    const adminKey = searchParams.get('key')
    const headerKey = request.headers.get('x-admin-key')

    const validKey = process.env.ADMIN_PASSWORD || 'admin123'

    if (adminKey !== validKey && headerKey !== validKey) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    await connectDB()

    const search = searchParams.get('search') || ''
    const ratingFilter = searchParams.get('rating') || ''

    let query = {}

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { product: { $regex: search, $options: 'i' } },
        { review: { $regex: search, $options: 'i' } },
      ]
    }

    if (ratingFilter && ratingFilter !== 'all') {
      query.rating = Number(ratingFilter)
    }

    const reviews = await Review.find(query).sort({ createdAt: -1 }).lean()

    return NextResponse.json(
      { success: true, data: reviews, count: reviews.length },
      { status: 200 }
    )
  } catch (error) {
    console.error('GET /api/reviews error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

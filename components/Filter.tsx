import { View, Text, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { router, useLocalSearchParams } from 'expo-router'
import { categories } from '@/constants/data'

const Filter = () => {
  const params = useLocalSearchParams<{ filter?: string }>()
  const [selectedCategory, setSelectedCategory] = useState(params.filter || 'All')
  const handleCategoryPress = (category: string) => {
    if(selectedCategory === category) {
      setSelectedCategory('All')
      router.setParams({ filter: 'All' })
      return;
    } else {
      setSelectedCategory(category)
      router.setParams({ filter: category })
    }
  }
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className='mt-3 mb-2'>
      {categories.map((category, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => handleCategoryPress(category.category)}
          className={`flex flex-col items-start mr-4 px-4 py-2 rounded-full  ${selectedCategory === category.category ? 'bg-primary-300' : 'bg-gray-200'}`}
        >
          <Text
            className={`text-sm font-medium ${selectedCategory === category.category ? 'text-white' : 'text-gray-800'}`}
          >
            {category.title}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  )
}

export default Filter

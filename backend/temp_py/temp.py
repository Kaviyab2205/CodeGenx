arr = [int(x) for x in input("Enter array elements separated by space: ").split()]

largest = arr[0]  # assume first element is largest
for num in arr[1:]:
    if num > largest:
        largest = num

print("Largest element is:", largest)

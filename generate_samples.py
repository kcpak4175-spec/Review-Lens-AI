import csv
import random
from datetime import datetime, timedelta

def generate_reviews(file_path, count=100):
    headers = ['id', 'rating', 'title', 'content', 'author', 'date', 'helpful_votes', 'verified_purchase']
    
    titles = [
        "정말 만족합니다!", "배송이 빨라요", "생각보다 별로네요", "가성비 최고입니다", 
        "디자인이 예뻐요", "추천합니다", "보통이에요", "재구매 의사 있습니다", 
        "사용하기 편리해요", "선물용으로 좋습니다", "포장이 꼼꼼해요", "품질이 좋네요"
    ]
    
    contents = [
        "제품의 마감이 아주 훌륭합니다. 배송도 하루만에 왔어요.",
        "기대했던 것보다 색상이 더 예쁘네요. 잘 쓰겠습니다.",
        "가격 대비 성능이 매우 뛰어납니다. 친구들에게도 추천했어요.",
        "포장이 아주 꼼꼼하게 와서 파손 없이 잘 받았습니다.",
        "한 달 사용해본 결과 소음이 적고 성능이 일정해서 만족스럽습니다.",
        "디자인은 예쁜데 기능이 조금 아쉽네요. 그래도 이 가격이면 괜찮습니다.",
        "배송은 좀 늦었지만 제품 자체는 마음에 듭니다.",
        "조립이 조금 까다로웠지만 완성하고 나니 아주 튼튼해요.",
        "사이즈가 생각보다 작네요. 구매하실 분들은 확인해보세요.",
        "선물로 줬는데 받는 사람이 아주 좋아하더라고요. 감사합니다."
    ]
    
    authors = ["김철수", "이영희", "박민준", "최서연", "정지우", "강도윤", "조예은", "윤하준", "임지민", "한지유"]
    
    start_date = datetime(2025, 1, 1)
    
    with open(file_path, 'w', encoding='utf-8-sig', newline='') as f:
        writer = csv.writer(f)
        writer.writerow(headers)
        
        for i in range(1, count + 1):
            id_val = i
            rating = random.randint(1, 5)
            title = random.choice(titles)
            content = random.choice(contents)
            author = random.choice(authors) + str(random.randint(10, 99))
            date = (start_date + timedelta(days=random.randint(0, 400))).strftime('%Y-%m-%d')
            helpful_votes = random.randint(0, 50)
            verified_purchase = random.choice(['TRUE', 'FALSE'])
            
            writer.writerow([id_val, rating, title, content, author, date, helpful_votes, verified_purchase])

if __name__ == "__main__":
    import os
    os.makedirs('samples', exist_ok=True)
    generate_reviews('samples/review.csv', 100)
    print("Successfully generated samples/review.csv")

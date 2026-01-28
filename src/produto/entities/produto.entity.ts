import { IsNotEmpty, IsNumber } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";

@Entity({ name: 'tb_produtos' })
export class Produto {
    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({ length: 255, nullable: false })
    nome: string;

    @IsNotEmpty()
    @Column({ length: 255, nullable: false })
    descricao: string;

    @IsNumber()
    @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
    preco: number;

    @IsNumber()
    @Column({ nullable: false})
    estoque: number;

    @ManyToOne(() => Categoria, (categoria) => categoria.produto)
    categoria: Categoria;
}